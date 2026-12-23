<p align="center"><a href="https://glidelang.dev"><img src=".github/images/banner.jpg" alt="Glide Studio: your first app is four lines away. The front page of the Glide website." width="100%"></a></p>

<p align="center">
  <a href="https://glidelang.dev"><b>Open the website</b></a> &nbsp;&nbsp;
  <a href="https://glidelang.dev/learn"><b>Lessons</b></a> &nbsp;&nbsp;
  <a href="https://glidelang.dev/docs"><b>Docs</b></a> &nbsp;&nbsp;
  <a href="https://github.com/Malcolm-xXx/Glide"><b>Glide itself</b></a>
</p>

# Glide Studio

This is the website for [Glide](https://github.com/Malcolm-xXx/Glide), the plain-English language for making apps. The website is written in Glide too, so every page here is also an example you can read.

## What is on it

<table>
  <tr>
    <td width="50%" valign="top"><a href="https://glidelang.dev/learn"><img src=".github/images/learn.jpg" alt="The Learn page, with ten short lessons"></a></td>
    <td width="50%" valign="top"><a href="https://glidelang.dev/docs"><img src=".github/images/docs.jpg" alt="The docs, open at Install Glide"></a></td>
  </tr>
  <tr>
    <td valign="top"><b>Ten lessons.</b> You type real code from the first one, right in the browser.</td>
    <td valign="top"><b>The docs.</b> Every part of Glide, with examples.</td>
  </tr>
</table>

## See how a page is made

Each page is one file in `screens/`. This is the start of the lesson about phones, in `screens/Phone.glide`:

```
Screen(Phone, in: Learn)
  Text("Lesson 2 of 10: On your phone") {gray}
  Meter(2, of: 10) {teal}
```

It reads the way it looks: a gray line of text, then a bar that is two tenths full.

## Run it on your computer

You need [Node](https://nodejs.org) 20 or newer. The website uses the Glide project in the folder next to it, so get both:

```sh
git clone https://github.com/Malcolm-xXx/Glide.git
git clone https://github.com/Malcolm-xXx/glide-studio.git
cd Glide
npm install
cd ../glide-studio
npm run dev
```

It opens at the address shown in the terminal. Save a file and the page updates.

`npm run build` makes the finished website in `dist/`.

## Where things are

| To change | Look in |
|---|---|
| A page | `screens/`, one file for each page |
| The docs | `public/lists/docs.json` |
| The menu, name and colors | `app.glide` |
| Pictures | `public/` |

## Found a mistake?

[Tell us in Discussions](https://github.com/Malcolm-xXx/Glide/discussions). Small ones, like a spelling mistake, are welcome too.

## License

The website's code is under the [MIT license](LICENSE), and so are the code examples in the lessons and docs. Copy a part, change it and use it in your own app.

These are not covered by the MIT license, so please don't reuse them:

- The Glide, Drop and Wellens Consulting names and logos, and Ray the manta ray
- The pictures in `public/` and `.github/images/`
- The writing in the lessons, docs and other pages

If you make your own site from this code, please use your own name, logo, pictures and words.
