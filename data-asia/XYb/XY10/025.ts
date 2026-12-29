import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "空気よりも 軽い ガスを 体に ためて 浮かんでいる。 ガスは くさい上に 爆発する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶんれつ" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札から「ドガース」を2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562967,
				tcgplayer: 602909,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562967 },
		},
	],
	rarity: "Common",
	dexId: [109],
}

export default card
