import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "たいもうに ためた でんきが まんたんになると しっぽが ひかる。 ふれると しびれる けを とばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },
	level: 26,

	attacks: [
		{
			name: { ja: "ゆうでん" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分の山札の雷エネルギーを1枚、自分のポケモンにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "でんじげり" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698817,
				tcgplayer: 605913,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698817,
				tcgplayer: 605913,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [180],
}

export default card
