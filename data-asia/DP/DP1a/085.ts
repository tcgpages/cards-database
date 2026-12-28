import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ハガネール" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "ちちゅうの たかい あつりょくと ねつで きたえられた からだは あらゆる きんぞくよりも かたい。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワーク" },
	level: 50,

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Metal"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "メタルスラッシュ" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [208],
}

export default card
