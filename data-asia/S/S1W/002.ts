import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "chibi",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "かぐわしい 花の 香りで 相手を 惑わせ いばらの ムチで 激しく 打ちつける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },

	attacks: [
		{
			name: { ja: "しびれどく" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。コインを1回投げオモテなら、さらにマヒにする。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568515 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [407],
}

export default card
