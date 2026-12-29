import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "レントラーGL" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",
	level: 48,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "トラッシュボルト" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の手札のエネルギーを1枚トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678109,
				tcgplayer: 607174,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678109 },
		},
	],
	rarity: "Holo Rare",
	dexId: [405],
	suffix: "SP",
}

export default card
