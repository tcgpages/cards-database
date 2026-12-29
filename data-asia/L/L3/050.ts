import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "しゅうだんで ふねに おそいかかり ふなぞこを くいちぎり しずめる。 ジャングルの かわに せいそくする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「かみつく」のダメージは「40」になる。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668835,
				tcgplayer: 608426,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668835 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668835,
				tcgplayer: 608507,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668835 },
		},
	],
	rarity: "Common",
	dexId: [318],
}

export default card
