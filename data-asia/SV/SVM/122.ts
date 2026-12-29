import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "パフュートン" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "きれい好きで 几帳面。 フローラルな 香りを まとって まわりの ポケモンたちを 癒す。" },
	stage: "Stage1",
	evolveFrom: { ja: "グルトン" },

	attacks: [
		{
			name: { ja: "パフュームスタンプ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
		{
			name: { ja: "とびだしヘッド" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801365,
				tcgplayer: 630276,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [916],
}

export default card
