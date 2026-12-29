import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ナッシーV" },
	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 240,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "のびのびそだつ" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から草エネルギーを5枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ブンブンヘッド" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、このポケモンについている草エネルギーの数×30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576659 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [103],
}

export default card
