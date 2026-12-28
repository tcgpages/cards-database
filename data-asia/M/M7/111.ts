import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メガガブリアスZex" },
	illustrator: "akagi",
	category: "Pokemon",
	hp: 360,
	types: ["Dragon"],
	stage: "Stage2",
	evolveFrom: { ja: "ガバイト" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドラゴアベンジャー" },
			damage: "30×",
			cost: ["Water", "Fighting"],
			effect: { ja: "自分のトラッシュにある竜ポケモンの枚数×30ダメージ。" },
		},
		{
			name: { ja: "ソニックエッジ" },
			damage: 240,
			cost: ["Water", "Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735496 },
		},
	],
	regulationMark: "J",
	rarity: "Special illustration rare",
	dexId: [445],
}

export default card
