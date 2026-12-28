import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "にじ色と 言われる きれいな ウロコは 見る方向を 変えると 様々な 色に 変化する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },

	attacks: [
		{
			name: { ja: "クリアサーチ" },
			cost: ["Water"],
			effect: { ja: "自分の山札から好きなカードを3枚選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569085,
				tcgplayer: 601521,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569085 },
		},
	],
	rarity: "Rare",
	dexId: [350],
}

export default card
