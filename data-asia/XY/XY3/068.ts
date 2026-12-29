import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "クレッフィ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "カギを 集める 習性。 敵に 襲われると ジャラジャラと カギを 打ち鳴らして 威嚇する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひみつのカギ" },
			effect: { ja: "このポケモンがいるかぎり、自分の妖ポケモン全員の抵抗力は、すべて「-40」になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "フェアリーロック" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564123,
				tcgplayer: 603486,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564123 },
		},
	],
	rarity: "Common",
	dexId: [707],
}

export default card
