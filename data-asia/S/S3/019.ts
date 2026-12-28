import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤッキー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "水が きれいな 場所を 好む。 頭に ためこんだ 水が減ると 尻尾から 吸いあげて 補給。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒヤップ" },

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water"],
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568724 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [516],
}

export default card
