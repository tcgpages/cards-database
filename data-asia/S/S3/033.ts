import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "パッチラゴン" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: { ja: "古代では たくましい 下半身で 無敵だったが 餌の 植物を 食べつくしてしまい 絶滅した。" },
	stage: "Stage1",
	evolveFrom: { ja: "めずらしい化石" },

	attacks: [
		{
			name: { ja: "アッパーでんりゅう" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "次の自分の番、このポケモンの「アッパーでんりゅう」のダメージは「＋90」される。" },
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 200,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568738 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [880],
}

export default card
