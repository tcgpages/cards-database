import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ミネズミ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "警戒心が 強く 必ず 一匹は 見張りを しているのだが 後ろからの 敵には 気づかない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パトロール" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568497,
				tcgplayer: 601622,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568497,
				tcgplayer: 601622,
			},
		},
	],
	rarity: "Common",
	dexId: [504],
}

export default card
