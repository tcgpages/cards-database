import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "発電所などに 現れる。 モンスターボールと 間違えて 触って しびれる 人が 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 40,
			cost: ["Lightning", "Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 533937,
				tcgplayer: 596132,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [100],
}

export default card
