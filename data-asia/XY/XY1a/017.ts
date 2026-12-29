import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "真ん中の コアと呼ばれる 部分は 七色に 輝く。 これを 宝石にする 人も いるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Water"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。このポケモンのHPをすべて回復する。" },
		},
		{
			name: { ja: "コアスプラッシュ" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに超エネルギーがついているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564507,
				tcgplayer: 603095,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564507,
				tcgplayer: 603095,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [121],
}

export default card
