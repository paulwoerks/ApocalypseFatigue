export const Routes = {
    HOME: "/",
    EXHIBITION: "/exhibition",
    LEGALNOTICE: "/legalnotice",
    PRIVACY: "/privacy",
    CONTACT: "/contact",
    PAUL: "/paul",
    NOTFOUND: "*",
}

export const PageTitles = (t) => ({
    [Routes.HOME]: t('nav.exhibition'),
    [Routes.EXHIBITION]: t('nav.exhibition'),
    [Routes.LEGALNOTICE]: t('nav.legalnotice'),
    [Routes.PRIVACY]: t('nav.privacy'),
    [Routes.CONTACT]: t('nav.contact'),
    [Routes.NOTFOUND]: t('nav.notfound'),
});