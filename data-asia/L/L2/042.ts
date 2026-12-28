import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "デルビル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "なかまだけで わかりあえる なきごえで おたがいの いちを たしかめながら えものをおいつめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669044,
				tcgplayer: 608836,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669044 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669044,
				tcgplayer: 608917,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669044 },
		},
	],
	rarity: "Common",
	dexId: [228],
}

export default card
