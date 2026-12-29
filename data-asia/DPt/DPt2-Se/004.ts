import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ四" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: 49,

	attacks: [
		{
			name: { ja: "ちょくげきひこう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
		{
			name: { ja: "ふきとばし" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608764 },
		},
	],
	rarity: "None",
	dexId: [469],
	suffix: "SP",
}

export default card
