import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "マッハの スピードで 空を 飛ぶ。 胸の 封印を はがすと エネルギーが 暴走してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	attacks: [
		{
			name: { ja: "たいかパンチ" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンの上から「進化カード」を1枚はがして退化させる。はがしたカードは、相手の手札にもどす。" },
		},
		{
			name: { ja: "ゴーストハンマー" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569097,
				tcgplayer: 601519,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569097 },
		},
	],
	rarity: "Rare",
	dexId: [623],
}

export default card
