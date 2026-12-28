import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ヒヒダルマ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "退化したはずの 炎袋が 怒りで 復活。 ところかまわず 炎を 噴きまくり 暴れる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ダルマッカ" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "フローズンヒート" },
			damage: "110+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている水エネルギーを、すべてトラッシュする。その場合、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568720 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [555],
}

export default card
