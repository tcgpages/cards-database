import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "クラブ" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "海の 近くで 見つかる。 大きな ハサミは もぎとっても あとから また 生えてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクアシャワー" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "はさむ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568525 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [98],
}

export default card
