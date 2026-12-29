import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "ちびギアを 高速回転させて 弾き飛ばす 攻撃を 繰り出す。 ちびギアが 戻れないと 危険。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "チャージビーム" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "はさむ" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569287,
				tcgplayer: 601395,
			},
		},
	],
	rarity: "Common",
	dexId: [600],
}

export default card
