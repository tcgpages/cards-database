import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ガントル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "体内に 収まりきらず 漏れ出した エネルギーが 固まり オレンジ色の 結晶になった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンゴロ" },

	attacks: [
		{
			name: { ja: "コアヒール" },
			cost: ["Fighting"],
			effect: { ja: "このポケモンについている闘エネルギーを1個選び、トラッシュする。その後、このポケモンのHPを「50」回復する。" },
		},
		{
			name: { ja: "パワージェム" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564006,
				tcgplayer: 603550,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564006 },
		},
	],
	rarity: "Common",
	dexId: [525],
}

export default card
