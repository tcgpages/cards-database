import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	level: 79,

	attacks: [
		{
			name: { ja: "つんざく" },
			damage: 10,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、相手プレイヤーは、手札から「トレーナー」「スタジアム」を出して使えない。" },
		},
		{
			name: { ja: "きずをえぐる" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターが2個以上のっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678659,
				tcgplayer: 607053,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678659,
				tcgplayer: 607053,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [483],
	suffix: "SP",
}

export default card
