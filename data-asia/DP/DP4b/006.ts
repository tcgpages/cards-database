import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "みつりんに せいそくする。 えだから えだへ とびうつりながら いどうして えものに せっきんする。" },
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },
	level: 26,

	attacks: [
		{
			name: { ja: "クロロフィル" },
			cost: [],
			effect: { ja: "自分の山札の草エネルギーを2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "どくをはく" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698596,
				tcgplayer: 606837,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698596,
				tcgplayer: 606837,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [253],
}

export default card
