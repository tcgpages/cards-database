import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],

	description: { ja: "弾力のある 体の 中に 行き場のない 魂を 取りこんで あの世に 連れていくと 言われる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しのこくいん" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、ダメカン4個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "じこあんじ" },
			damage: 60,
			cost: ["Psychic"],
			effect: { ja: "次の自分の番、このポケモンの「じこあんじ」のダメージは「+60」される。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598449,
				cardmarket: 471494,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [477],
}

export default card
