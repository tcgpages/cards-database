import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "ポケモンで 一番 強力な 催眠術を 使う。 相手を 意のままに 操ってしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	attacks: [
		{
			name: { ja: "スキルコントロール" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトル場の「メガシンカex」が持つワザを1つ選び、このワザとして使う。" },
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735217 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [687],
}

export default card
