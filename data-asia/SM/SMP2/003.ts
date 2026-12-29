import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "陽気な 音楽を 聴くと 体中に 力が みなぎり 踊らずには いられなくなるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "テーブルサービス" },
			effect: { ja: "自分の番に1回使える。自分のポケモン1匹のHPを「30」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "なぐってひっこむ" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596442 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [272],
}

export default card
