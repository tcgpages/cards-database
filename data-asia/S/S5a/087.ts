import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "パッチラゴンVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Lightning"],
	stage: "VMAX",
	evolveFrom: { ja: "パッチラゴンV" },

	attacks: [
		{
			name: { ja: "トラップスパーク" },
			damage: 60,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このポケモンがワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを12個のせる。" },
		},
		{
			name: { ja: "ダイインパクト" },
			damage: 200,
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570452 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [880],
}

export default card
