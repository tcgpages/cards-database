import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "耳の 内側の 目玉模様から サイコパワーを 出すが あまりにも 強力なので ふさいでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャスパー" },

	attacks: [
		{
			name: { ja: "エネギフト" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札からエネルギーを2枚まで選び、ベンチポケモン1匹につける。" },
		},
		{
			name: { ja: "サイコショット" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563457,
				tcgplayer: 605285,
			},
		},
	],
	rarity: "None",
	dexId: [678],
}

export default card
