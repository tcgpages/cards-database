import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "左右にある ユニットから だす 電磁波で 重力を さえぎって 空に 浮かぶのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マグネチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから「基本雷エネルギー」を2枚まで選び、ベンチポケモン1匹につける。" },
		},
		{
			name: { ja: "スピードボール" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723871,
				tcgplayer: 593326,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [81],
}

export default card
