import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "サボネア" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "さばくに せいそく。たいないに すいぶんを ためることで みずを のまずに ３０にちかん いきられる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "どくばり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698599,
				tcgplayer: 606821,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698599,
				tcgplayer: 606821,
			},
		},
	],
	rarity: "Common",
	dexId: [331],
}

export default card
