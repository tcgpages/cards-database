import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "En Morikura",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "全身から 染み出す 油は とても なめらか。 肌荒れに 悩む 人にも 効果的なのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 50,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801351,
				tcgplayer: 630262,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [573],
}

export default card
