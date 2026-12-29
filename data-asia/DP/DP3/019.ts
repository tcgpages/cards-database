import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ガーメイル" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "はなの ミツが だいすき。 ミツハニーの あつめた ミツを よこどりして たべてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },
	level: 39,

	attacks: [
		{
			name: { ja: "ぎんいろのかぜ" },
			cost: [],
			effect: { ja: "次の自分の番、このワザを受けた相手が受けるワザによるダメージは、「+40」される。" },
		},
		{
			name: { ja: "いかりのりんぷん" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分にダメージカウンターがのっているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698787,
				tcgplayer: 605941,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698787,
				tcgplayer: 605941,
			},
		},
	],
	rarity: "Rare",
	dexId: [414],
}

export default card
