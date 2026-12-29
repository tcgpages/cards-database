import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アギルダー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "素早い 動きで 毒を 飛ばし 戦う。 アギルダーが 主役の 映画や マンガは 大人気。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョボマキ" },

	attacks: [
		{
			name: { ja: "ジェットヘッド" },
			damage: 70,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570278 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [617],
}

export default card
