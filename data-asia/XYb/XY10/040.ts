import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "洞窟の 奥深くで 暮らし 生態系を 破壊する者を 監視していると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けいかい" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "オーラブレイク" },
			damage: 70,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた悪または妖ポケモンは、ワザが使えない。" },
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
				cardmarket: 562982,
				tcgplayer: 602924,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562982 },
		},
	],
	rarity: "Uncommon",
	dexId: [718],
}

export default card
