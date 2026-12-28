import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "モルフォン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "はばたいて りんぷんを まきちらす。 りんぷんが からだに つくと どくの せいぶんが ひふに しみこんでくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コンパン" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "あぶないりんぷん" },
			effect: { ja: "このポケモンが、バトル場で相手のワザによるダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンをどくとねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "かくらんひこう" },
			damage: 50,
			cost: ["Grass", "Grass"],
			effect: { ja: "次の相手の番、自分はワザによる効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698773,
				tcgplayer: 605992,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698773,
				tcgplayer: 605992,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [49],
}

export default card
