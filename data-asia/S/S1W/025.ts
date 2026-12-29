import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "満月の夜 影が 勝手に 動きだして 笑うのは ゲンガーの しわざに 違いない。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ライフシェイカー" },
			effect: { ja: "自分の番に何回でも使える。自分の場の超ポケモンにのっているダメカンを1個選び、自分の別の超ポケモンにのせ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568538 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [94],
}

export default card
