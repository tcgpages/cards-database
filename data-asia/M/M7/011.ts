import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "アギルダー" },
	illustrator: "Yuta Kawazu",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "素早い 動きで 毒を 飛ばし  戦う。 アギルダーが 主役の  映画や マンガは 大人気。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョボマキ" },

	attacks: [
		{
			name: { ja: "しのびぎり" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の場の進化ポケモンの数×50ダメージ。" },
		},
		{
			name: { ja: "せめこむ" },
			damage: 70,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735176 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [617],
}

export default card
