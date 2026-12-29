import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "スワンナ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "優雅な みかけに よらず 翼で 力強く 羽ばたき 数千キロ 飛び続けられる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コアルヒー" },

	attacks: [
		{
			name: { ja: "つばめがえし" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "きりばらい" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、場に出ている「スタジアム」をトラッシュしてよい。その場合、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568429,
				tcgplayer: 601673,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568429,
				tcgplayer: 601673,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [581],
}

export default card
