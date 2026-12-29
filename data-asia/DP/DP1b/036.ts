import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "パルキア" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "くうかんを ゆがめる のうりょくを もち シンオウちほうの しんわでは かみさまとして えがかれている。" },
	stage: "Basic",
	level: 67,

	attacks: [
		{
			name: { ja: "あくうせつだん" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "自分の山札の「スタジアム」を1枚、相手プレイヤーに見せてから手札に加え、山札を切る。その場合、場の「スタジアム」をトラッシュ。" },
		},
		{
			name: { ja: "トランスバック" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "のぞむなら、コインを1回投げてよい。オモテなら、自分のエネルギーをすべてトラッシュし、相手と相手についているすべてのカードを、相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699291,
				tcgplayer: 605683,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699291,
				tcgplayer: 605683,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [484],
}

export default card
