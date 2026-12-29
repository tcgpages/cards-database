import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "イキリンコ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "緑色の 羽の イキリンコが 最大勢力。 エサを 探す 朝と 晩は とても 騒がしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くわえる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801366,
				tcgplayer: 630277,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [931],
}

export default card
