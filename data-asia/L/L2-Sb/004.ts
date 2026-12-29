import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "カラに おおわれているが じゆうに とびまわれる。 かたさと はやさを もつので はかいりょく ばつぐんだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "スピードアタック" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669087 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669087,
				tcgplayer: 611143,
			},
		},
	],
	rarity: "None",
	dexId: [247],
}

export default card
