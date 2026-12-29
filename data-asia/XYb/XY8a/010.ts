import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "マグマラシ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "戦闘中 背中を 向けたら 要注意。 背中の 炎で 攻撃してくる 前触れだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒノアラシ" },

	attacks: [
		{
			name: { ja: "ミニふんか" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュし、そのカードがエネルギーなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563328,
				tcgplayer: 604036,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563328 },
		},
	],
	rarity: "Common",
	dexId: [156],
}

export default card
