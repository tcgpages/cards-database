import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "レックウザC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	level: 73,

	attacks: [
		{
			name: { ja: "トラッシュバースト" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分の手札のエネルギーを5枚までトラッシュしてよい。その場合、トラッシュしたエネルギーの枚数×10ダメージを追加。" },
		},
		{
			name: { ja: "たつまき" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数ぶんのエネルギーを、相手からトラッシュ。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677629,
				tcgplayer: 607406,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677629 },
		},
	],
	rarity: "Holo Rare",
	dexId: [384],
	suffix: "SP",
}

export default card
