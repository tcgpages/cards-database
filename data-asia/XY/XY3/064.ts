import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴロンダ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "気性が 荒く ケンカっ早いが 弱いものいじめは 許さない。 葉っぱで 敵の 動きを 読む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンチャム" },

	attacks: [
		{
			name: { ja: "ぶちのめす" },
			damage: "30+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札からグッズを1枚選び、トラッシュしてよい。その場合、40ダメージを追加。" },
		},
		{
			name: { ja: "アームハンマー" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564119,
				tcgplayer: 603511,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564119 },
		},
	],
	rarity: "Rare",
	dexId: [675],
}

export default card
