import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "kantaro",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ふさふさの 耳と しっぽを たくみに 操って 水中での バランスを たもつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "すもぐり" },
			cost: ["Water"],
			effect: { ja: "自分のトラッシュから「基本水エネルギー」を3枚まで選び、相手に見せて、手札に加える。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 50,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744978,
				tcgplayer: 589067,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [8],
}

export default card
