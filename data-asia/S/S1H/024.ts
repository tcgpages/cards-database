import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ムシャーナ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "いつも まどろみ 夢を 見ている。 寝起きは とっても 不機嫌に なるので そっとして おこう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムンナ" },

	attacks: [
		{
			name: { ja: "じゅくすいはどう" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。このねむりで投げるコインは2回になり、すべてオモテが出ないと回復しない。" },
		},
		{
			name: { ja: "ヒプノブラスト" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンがねむりなら、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568476 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [518],
}

export default card
