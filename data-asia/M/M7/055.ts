import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ディンルー" },
	illustrator: "matazo",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "とても 重たい 頭を ゆっくり 振り下ろし 深さ５０メートルの 長大な 地割れを 引き起こす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたきつぶす" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
		{
			name: { ja: "ヘビーボンバー" },
			damage: "250-",
			cost: ["Darkness", "Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるためのエネルギーの数×50ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735220 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [1003],
}

export default card
