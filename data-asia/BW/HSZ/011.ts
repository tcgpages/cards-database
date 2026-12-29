import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ダイケンキ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "よろいに 仕込まれた 剣の 一振りで 相手を 倒す。 ひとにらみで 敵を 黙らせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "フタチマル" },

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 50,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "はかいのうず" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568898 },
		},
	],
	rarity: "None",
	dexId: [503],
}

export default card
