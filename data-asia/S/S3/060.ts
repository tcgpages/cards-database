import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "発光体の 光を 見つめると たちまち 催眠状態になり カラマネロに 操られてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	attacks: [
		{
			name: { ja: "ぶきみなねんぱ" },
			damage: 50,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "つつきまわす" },
			damage: "80+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568766 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [687],
}

export default card
