type Installments = {
  mastercard: Array<any>;
  pix: Array<any>;
}

export const organizeInstallments = (productInstallments: any): Installments => {
  const organizedInstallments: any = {};
  if (productInstallments) {
    productInstallments?.map((installment: any) => {
        const key = installment.PaymentSystemName.split(" ")[0].toLowerCase()

        if (!organizedInstallments[key]) {
            organizedInstallments[key] = []
        }

        organizedInstallments[key].push(installment);
    });

    const myKeys = []
    for (let key in organizedInstallments) {
        myKeys.push(key)
    }

    return {
      mastercard: organizedInstallments.mastercard,
      pix: organizedInstallments.pix,
    };
  }

  return {
    mastercard: [],
    pix: []
  };
}
