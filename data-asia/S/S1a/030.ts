import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "クワガノン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "お腹で 発電した 電気を 大きな 顎で 収束させて 大出力の ビームを 撃つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "デンヂムシ" },

	attacks: [
		{
			name: { ja: "パワフルストーム" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについているエネルギーの数×20ダメージ追加。" },
		},
		{
			name: { ja: "でんげきビーム" },
			damage: 170,
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570213 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [738],
}

export default card
