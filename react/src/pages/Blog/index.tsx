import React, { useEffect, useState } from "react";

import { BlogProps } from "./types";
import { schema } from "./schema";

import "./global.css";

type Laguages = "US" | "BR" | undefined;

export const Blog: StorefrontFunctionComponent<BlogProps> = ({ language }) => {
  const [lang, setLang] = useState<Laguages>(undefined);
  const [categoryIds, setCategoryIds] = useState<number[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const _categoryIds = {
    US: [13, 12, 15, 10, 11], // Comunity, Events, Designer, Impact, Inspiration
    BR: [7, 4, 8, 5, 6] // Comunidade, Female Partner, Eventos, Impacto, Inspiração
  };

  useEffect(() => {
    if (language) {
      setLang(language);
    }
  }, [language]);

  useEffect(() => {
    if (lang) setCategoryIds(_categoryIds[lang]);
  }, [lang]);

  useEffect(() => {
    if (categoryIds.length) {
      fetchAllData();
    }

    async function fetchAllData() {
      await fetch("https://tennisbar.club/wp-json/wp/v2/categories")
        .then((res) => res.json())
        .then((data) => {
          const filtered = data.filter((v: any) => categoryIds.includes(v.id));
          setCategories(filtered);
        });

      await fetch(
        `https://tennisbar.club/wp-json/wp/v2/posts?categories=${categoryIds.join(
          ","
        )}`
      )
        .then((response) => response.json())
        .then((data) => {
          const filteredPosts: any[] = data.map((p: any) => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(p.content.rendered, "text/html");
            const imageUrl = doc.querySelector(
              "img.size-full"
            ) as HTMLImageElement;

            return {
              id: p.id,
              title: p.title.rendered,
              link: p.link,
              description: p.yoast_head_json.description,
              imageUrl: imageUrl?.src,
              imageCaption: imageUrl?.alt,
              categories: p.categories
            };
          });

          setAllPosts(filteredPosts);
          setPosts(filteredPosts);
          setLoading(false);
        });
    }
  }, [categoryIds]);

  const filterByCategory = (categoryId: number) => {
    const _posts = allPosts.filter((p) => {
      return p?.categories.includes(categoryId);
    });
    setPosts(_posts);
  };

  return (
    <main className="blog_main">
      <ul className="blog-menu">
        {categories.map((c) => (
          <li className="blog-item" key={`category-id-${c.id}`}>
            <a
              href={`#${c.slug}`}
              onClick={(e) => {
                filterByCategory(c.id);
                e.preventDefault();
              }}
            >
              {c.name}
            </a>
          </li>
        ))}
      </ul>

      {loading && (
        <p className="no-posts-found">
          {lang === "US" ? `Loading..` : `Carregando...`}
        </p>
      )}

      {posts.length === 0 && !loading && (
        <p className="no-posts-found">
          {lang === "US" ? `No posts found` : `Não há posts nessa categorias`}
        </p>
      )}

      <div className="blog-posts">
        {posts &&
          posts.map((p) => (
            <article className="post-item" key={`post-id-${p.id}`}>
              <a
                href={p.link}
                target="_blank"
              >
                <img src={p.imageUrl} alt={p.imageCaption} />
                <hgroup>
                  <h3>{p.title}</h3>
                  <h4>{p.description}</h4>
                </hgroup>
              </a>
            </article>
          ))}
      </div>
    </main>
  );
};

Blog.schema = schema;
