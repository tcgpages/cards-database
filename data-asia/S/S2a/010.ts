import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "グソクムシャ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "勝つためには 手段を 問わない。 相手の 隙を ついて 前脚の 小さな ツメで とどめを 刺す。" },
	stage: "Stage1",
	evolveFrom: { ja: "コソクムシ" },

	attacks: [
		{
			name: { ja: "ぎゃっきょうぎり" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の場の「ポケモンV・GX」の数×50ダメージ追加。" },
		},
		{
			name: { ja: "スマッシュターン" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570283 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [768],
}

export default card
