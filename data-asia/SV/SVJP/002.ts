import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "オリジンパルキアVSTAR" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 280,
	types: ["Water"],
	stage: "VSTAR",
	evolveFrom: { ja: "オリジンパルキアV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スターポータル" },
			effect: { ja: "自分の番に使える。自分のトラッシュから水エネルギーを3枚まで選び、自分の水ポケモンに好きなようにつける。［対戦中、自分はVSTARパワーを1回しか使えない。］" },
		},
	],

	attacks: [
		{
			name: { ja: "あくうのうねり" },
			damage: "60+",
			cost: ["Water", "Water"],
			effect: { ja: "おたがいのベンチポケモンの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 770897 },
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [484],
}

export default card
