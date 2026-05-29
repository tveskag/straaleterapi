type News = {
  id: string,
  title: string,
  subtitle?: string,
  description?: string,
  date: Date,
  domains: ['dccc', 'aim'],
  location?: string,
  authors: Person['id'][],
  workinggroups?: Workinggroup['id'][],
  projects?: Project['id'][],
}

type Person = {
  id: string,
  name: string,
  position: string,
  location: string,
  domains: ['dccc', 'aim'],
  publications?: Publication['id'][],
  workinggroups?: Workinggroup['id'][],
  projects?: Project['id'][],
}

type Publication = {
  id: string,
  title: string,
  date: Date,
  authors: Person['id'][],
  source: URL,
}

type Project = {
  id: string,
  title: string,
  domains: ['dccc', 'aim'],
  people: Person['id'][],
}

type Workinggroup = {
  id: string,
  title: string,
  domains: ['dccc', 'aim'],
  people: Person['id'][],
}

type NavigationItem = {
  title: string,
  path: string,
  children?: NavigationItem,
  active?: boolean,
}

type Url = string;
type Mail = string;
type Logo = string;

type FooterContent = {
  left?: {
    domain: string
    availability: {
      title: string,
      url: Url,
    },
  },
  center: {
    title: string,
    subtitles: string[],
    slogan: string,
  },
  right?: {
    contact: {
      title: string,
      mail: Mail,
    }
    socials: {
      title: string,
      places: {
        url: Url,
        logo: Logo,
      }[]
    }
  },
  bottom?: {
    update: {
      title: string,
      date: Date,
    }
    madeby: {
      title: string,
      name: string[],
    }
  }
}
