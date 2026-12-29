import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },
	level: 68,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "グラビテーション" },
			effect: { ja: "おたがいの場のポケモン全員の最大HPは、それぞれ「20」ずつ小さくなる。おたがいの場で複数の「グラビテーション」がはたらいていても、小さくなるHPは「20」。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジオインパクト" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "場に自分の「スタジアム」があるなら、相手と同じタイプの相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677621,
				tcgplayer: 607405,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677621 },
		},
	],
	rarity: "Holo Rare",
	dexId: [376],
}

export default card
